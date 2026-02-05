import { addSeconds } from "date-fns";
import { transit_realtime } from "gtfs-realtime-bindings";

class GTFSCache {
	private cache:
		| {
				feed: transit_realtime.FeedMessage;
				validUntil: Date;
		  }
		| undefined = undefined;

	constructor() {}

	public tryGetCachedEntry() {
		if (this.cache) {
			console.log("hit? ", this.cache.validUntil > new Date());
			return this.cache.validUntil > new Date() ? this.cache : false;
		}

		return false;
	}

	public setCachedEntry(feed: transit_realtime.FeedMessage) {
		this.cache = {
			feed,
			validUntil: addSeconds(new Date(), 60),
		};
	}
}

export const cache = new GTFSCache();
