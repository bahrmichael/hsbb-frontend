import { redirect } from '@sveltejs/kit';

// Old pages and referral links (e.g. /appraisal, /<referrer>) go to the front page.
export function GET() {
	redirect(308, '/');
}
