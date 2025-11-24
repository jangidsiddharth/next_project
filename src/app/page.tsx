// "use cache";
// import { Suspense } from "react";

import Image from "next/image";

// import UserList from "@/components/UserList";
import Banner1 from "../assets/images/homebanner.png";

export default async function Home() {
  return (
    // <div>
    //   <h1>Hello Next</h1>
    //   <Suspense fallback={"<div><h1>loading ...</h1></div>"}>
    //   <UserList />
    //   </Suspense>
    // </div>
    <div className="fullPage">
      <div className="homebanner-section">
        <div className="homebanner-thumb">
          <Image src={Banner1} alt={"banner-image"} loading="eager" />
        </div>
        <div className="homebanner-content">
          <div className="container">
            <h1>Capture and cherish your memories</h1>
            <div className="btn-groups mt-5">
              <button className="btn btn-white">Get Started</button>
              <a className="btn btn-white" href="/productDetail">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="section_full homevideosection">
        <div className="container">
          <h3 className="text-center d-block w-100 sectionHeading">
            Create a beautiful pregnancy and baby book <br />
            with guided prompts to capture memories as they happen. <br />
            No overwhelm, just cherished moments.
          </h3>
          <p className="mt-4 text-center d-block w-100 sectionsubheading">
            Watch as your book comes to life automatically. <br />
            With the design done for you, you’ll have more time for what truly
            matters - making memories!
          </p>
          <div className="video-secton mt-5">
            <video width="320" height="240" poster={"./poster.png"}>
              {/* <source src={VideoBanner} type="video/mp4" /> */}
            </video>
          </div>
        </div>
      </div>
    </div>
  );
}
