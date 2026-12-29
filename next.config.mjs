const legacyRoutes = {
  "index.html": "/",
  "index-2.html": "/",
  "package.html": "/package",
  "packagee7b1.html": "/packages/starter",
  "package5c36.html": "/packages/professional",
  "package4265.html": "/packages/business",
  "packageb048.html": "/packages/startup_ecommerce",
  "package9534.html": "/packages/business_ecommerce",
  "package613b.html": "/packages/enterprise",
  "package05fa.html": "/packages/combo_package",
};
export default {
  devIndicators: false,
  async rewrites() {
    return ["", "/lp2", "/www.webdesigntorque.com/lp2"].flatMap((prefix) => [
      ...(prefix ? [{ source: prefix, destination: "/" }] : []),
      ...Object.entries(legacyRoutes).map(([file, destination]) => ({
        source: prefix + "/" + file,
        destination,
      })),
    ]);
  },
};
