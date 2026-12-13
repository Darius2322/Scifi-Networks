-- 009 and 011 only add enum values; on a fresh database run them as their own
-- step before 010 and 012:
alter type app_role add value if not exists 'customer_care';
alter type app_role add value if not exists 'worker';
