# Example: Ledgerline, before and after

Ledgerline is a fictional tool that chases unpaid invoices for small studios. This is its main screen, built twice:
once the way an agent usually builds a dashboard, once with the playbook.

| Before                                               | After                                                        |
| ---------------------------------------------------- | ------------------------------------------------------------ |
| ![Purple dashboard with four stat cards](before.jpg) | ![Dashboard built around an aged-receivables bar](after.jpg) |
| `unslop lint`: 9 errors, 17 warnings                 | `unslop lint`: no findings                                   |

## What changed, and why

1. **The direction comes from the product's world.** Bookkeepers already sort unpaid money by age. The aging bar does
   that, sized by each bucket's share, and choosing a segment filters the table.
2. **Numbers that add up.** Four stat cards with "+12.5%" became one sentence: $15,940 outstanding, $10,890 of it
   overdue. The buckets sum to the total.
3. **A title that orients.** "Welcome back, Alex! 👋" became "Outstanding invoices", with the date it is true for.
4. **One colour, one meaning.** Stamp red marks only invoices 61+ days late: the bar segment, the row and its days.
5. **Each row says what happens next.** The reminder column turns a list of debts into a schedule.
6. **A state beyond the busy one.** "Paid this week" reports what went well.
7. **No motion on purpose.** For a screen opened every day, filtering is instant.

Open `before.html` and `after.html` in a browser to compare.
