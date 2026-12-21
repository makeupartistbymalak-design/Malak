# First administrator setup

1. Create the Supabase project and apply all SQL migrations in `supabase/migrations`.
2. Register a normal customer account in the app using the email you want for Malak's administrator account.
3. In Supabase Dashboard → SQL Editor, verify the exact email and promote that profile. Replace the email below with the verified account email:

```sql
update public.profiles p
set role = 'admin', updated_at = now()
from auth.users u
where p.id = u.id
  and lower(u.email) = lower('YOUR_ADMIN_EMAIL');
```

4. Verify exactly one row was updated. Never expose the service-role key in the app or share it.
5. Sign out and sign back in. Open `/admin`.

Administrator roles are assigned only through trusted SQL/dashboard operations. The signup trigger always creates a customer role; a client cannot promote itself.
