-- TABLES --

-- 1. Profiles: User balances and stats
CREATE TABLE IF NOT EXISTS profiles (
  id TEXT PRIMARY KEY, -- TON Wallet Address
  telegram_id TEXT,
  username TEXT,
  balance DECIMAL DEFAULT 0,
  referral_id TEXT UNIQUE DEFAULT LOWER(SUBSTRING(MD5(RANDOM()::TEXT), 1, 8)),
  referred_by TEXT REFERENCES profiles(referral_id),
  is_vip BOOLEAN DEFAULT FALSE,
  total_won DECIMAL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Rooms: Active lottery rooms
CREATE TABLE IF NOT EXISTS rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  interval TEXT CHECK (interval IN ('daily', 'weekly', 'monthly')),
  entry_fee DECIMAL NOT NULL,
  prize DECIMAL NOT NULL,
  max_participants INT NOT NULL,
  current_participants INT DEFAULT 0,
  status TEXT DEFAULT 'open',
  system_id INT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_drawn_at TIMESTAMPTZ
);

-- 3. Tickets: Each entry in a room
CREATE TABLE IF NOT EXISTS tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES rooms(id),
  user_id TEXT REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Winners: History of lottery results
CREATE TABLE IF NOT EXISTS winners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES rooms(id),
  user_id TEXT REFERENCES profiles(id),
  amount DECIMAL NOT NULL,
  drawn_at TIMESTAMPTZ DEFAULT NOW()
);

-- FUNCTIONS --

-- Increment Balance function (Used for deposits/wins)
CREATE OR REPLACE FUNCTION increment_balance(user_id TEXT, amount DECIMAL)
RETURNS void AS $$
BEGIN
  UPDATE profiles
  SET balance = balance + amount
  WHERE id = user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Join Room function (Atomic transaction)
CREATE OR REPLACE FUNCTION join_room(p_room_id UUID, p_user_id TEXT, p_fee DECIMAL)
RETURNS void AS $$
DECLARE
  v_current INT;
  v_max INT;
  v_balance DECIMAL;
BEGIN
  -- Get room status
  SELECT current_participants, max_participants INTO v_current, v_max FROM rooms WHERE id = p_room_id;
  
  IF v_current >= v_max THEN
    RAISE EXCEPTION 'Room is full';
  END IF;

  -- Check balance
  SELECT balance INTO v_balance FROM profiles WHERE id = p_user_id;
  IF v_balance < p_fee THEN
    RAISE EXCEPTION 'Insufficient balance';
  END IF;

  -- 1. Deduct balance
  UPDATE profiles SET balance = balance - p_fee WHERE id = p_user_id;
  
  -- 2. Add ticket
  INSERT INTO tickets (room_id, user_id) VALUES (p_room_id, p_user_id);
  
  -- 3. Increment room count
  UPDATE rooms SET current_participants = current_participants + 1 WHERE id = p_room_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ROW LEVEL SECURITY (RLS) --
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE winners ENABLE ROW LEVEL SECURITY;

-- Allow public read of rooms and winners
CREATE POLICY "Public Read Rooms" ON rooms FOR SELECT TO PUBLIC USING (true);
CREATE POLICY "Public Read Winners" ON winners FOR SELECT TO PUBLIC USING (true);

-- Allow users to see their own profile
CREATE POLICY "Users see own profile" ON profiles FOR SELECT TO PUBLIC USING (id = auth.uid()); -- Or based on user ID logic
