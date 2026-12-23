// node_modules/.nitro/vite/services/ssr/assets/listing-interactions-gbWLCqy3.js
function isActivePaidSubscription(profile) {
	return profile?.subscription_status === "active" && !!profile.subscription_until && new Date(profile.subscription_until).getTime() > Date.now();
}
function isVerifiedShowroom(profile) {
	const verified = profile?.is_verified === true || profile?.verification_status === "verified";
	return !!profile?.is_showroom && verified && isActivePaidSubscription(profile);
}
function dataOperationSucceeded(result) {
	return !result?.error;
}
export { isActivePaidSubscription as n, isVerifiedShowroom as r, dataOperationSucceeded as t };
