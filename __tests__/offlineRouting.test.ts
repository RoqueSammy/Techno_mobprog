import { getOfflineWalkingRoute } from "../src/services/offlineRouting";

describe("Offline routing", () => {
  it("rejects locations outside the campus network", () => {
    const route = getOfflineWalkingRoute(
      { latitude: 0, longitude: 0 },
      { latitude: 8.486639, longitude: 124.655828 },
    );

    expect(route).toBeNull();
  });
});
