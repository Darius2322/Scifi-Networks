-- Run this BEFORE 008_voucher_routing_maintenance.sql, on its own.
alter type voucher_status add value if not exists 'reserved';
