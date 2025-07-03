export const validServiceSlugs = [
	"home-cleaning",
	"ac-repair",
	"plumbing",
	"electrical",
	"household-work",
	"carpentry",
];

export function isValidServiceSlug(slug) {
	return validServiceSlugs.includes(slug);
}
