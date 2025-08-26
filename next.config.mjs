import { withContentlayer } from "next-contentlayer";

const nextConfig = {
  experimental: {
    typedRoutes: true
  }
};

export default withContentlayer(nextConfig);
