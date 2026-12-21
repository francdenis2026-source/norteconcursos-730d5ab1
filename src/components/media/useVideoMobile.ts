import { useEffect, useState } from "react";
import { VIDEO_MOBILE_QUERY } from "./videoFullscreen";

/** Same breakpoint as the mobile workspace stylesheet, including touch tablets in landscape. */
export function useVideoMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(VIDEO_MOBILE_QUERY);
    const sync = () => setMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return mobile;
}
