import CloudinaryOptImage from "./CloudinaryOptImage";
import { firstResponseImages as Images } from "@/lib/firstResponseImages";
import ReviewCount from "./ReviewCount";
import { GoogleReviewsPayload } from "@/lib/googleReviews";
import { LuPhoneCall } from "react-icons/lu";

interface AlternativeHeroProps {
  reviewsData: GoogleReviewsPayload;
}

export default function AlternativeHero({ reviewsData }: AlternativeHeroProps) {
  return (
    <div className="bg-fr-primary relative z-0 overflow-hidden">
      <div className="flex flex-col lg:flex-row max-w-300 mx-auto gap-16 px-8 pt-16 pb-8">
        <div className="lg:flex-1 z-10">
          <h1 className="font-bold text-2xl text-fr-white text-balance max-w-[40ch] mb-2 text-center mx-auto lg:mx-0 lg:text-start lg:max-w-[80ch] tracking-tight">
            Rapid Response Drainage Services Across Norfolk, Suffolk &
            Cambridgeshire
          </h1>
          <ReviewCount reviewsData={reviewsData} classes={true} />
          <p className="text-fr-white font-light mb-8 max-w-[50ch] lg:max-w-[52ch] text-balance lg:text-pretty text-center mx-auto lg:text-start lg:mx-0">
            Blocked drain? Our local drainage engineers provide fast, reliable
            drain unblocking, CCTV drain surveys and specialist drain repairs,
            24 hours a day.
          </p>
          <div className="flex flex-col gap-2 mb-8 items-center lg:items-start">
            <a
              href="tel:+447537149523"
              aria-label="Call First Response Drainage on 07537 149523"
              className="inline-flex items-center justify-center gap-3 w-full max-w-80 min-h-14 rounded-sm px-6 py-4 bg-fr-accent-one text-fr-white text-lg font-bold tracking-tight ring-1 ring-inset ring-fr-white hover:bg-fr-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fr-white motion-safe:transition-colors duration-300"
            >
              <LuPhoneCall
                className="mt-1 shrink-0"
                size={16}
                aria-hidden="true"
              />
              Call 07537 149523
            </a>
            <p className="text-fr-white text-center max-w-80 text-sm w-full">
              Available 24/7 &#183; No call out fees
            </p>
          </div>
        </div>
        <div className="w-full lg:flex-1 place-content-center">
          <CloudinaryOptImage
            {...Images.monsterhifi}
            alt="Drainage monsters group portrait standing with drainage tools"
            sizes="(max-width: 511px) calc(100vw - 64px), 448px"
            preload
            fetchPriority="high"
            className="w-full h-auto max-w-md mx-auto"
          />
        </div>
      </div>
      {/* pattern div  */}
      {/* <div className="w-[200vw] h-[24vw] bg-fr-primary-dark/30 rounded-tl-[98%] absolute -z-20 bottom-0 -left-16 lg:-bottom-16 xl:-bottom-28" />
      <div className="w-[200%] h-[36vw] bg-fr-primary-dark/20 rounded-tr-[99%] absolute -z-10 max-h-70 rotate-8 -bottom-28 md:-bottom-42 lg:-bottom-68 xl:-bottom-90 -left-12 " /> */}
    </div>
  );
}
