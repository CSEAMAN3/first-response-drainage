import ContactForm from "@/components/ContactForm";
import Cta from "@/components/Cta";
import HomeCoverage from "@/components/HomeCoverage";
import { Metadata } from "next";
import StructuredData from "@/components/StructuredData";
import { buildContactPageSchema } from "@/lib/schema/contactPageSchema";
import ReviewCount from "@/components/ReviewCount";
import { getGoogleReviews } from "@/lib/googleReviews";
import { LuPhoneCall } from "react-icons/lu";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.1stresponsedrainage.co.uk";

export const metadata: Metadata = {
  title: "Contact 1st Response Drainage | Fast Callouts",
  description:
    "Have a drainage emergency? Contact 1st Response Drainage 24/7 for fast, relaible drainage services throughout Norfolk, Suffolk & Cambridgeshire.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default async function ContactPage() {
  const reviewsData = await getGoogleReviews();

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        id="contact-page-schema"
        data={buildContactPageSchema()}
      />
      <div className="bg-fr-primary px-8 pt-16 pb-32 text-fr-white">
        <h1 className="font-bold text-xl mb-2 sm:text-center sm:text-2xl">
          Contact 1st Response Drainage
        </h1>
        <ReviewCount reviewsData={reviewsData} newAltClasses={true} />
        <p className="font-light text-balance mb-4 sm:text-center max-w-[80ch] sm:mx-auto">
          If you&#39;re dealing with a drainage issue or simply need some
          advice, Our team is here to help. With expert drainage engineers
          covering Norfolk, Suffolk and Cambridgeshire, we&#39;re ready to
          respond as quickly as possible.
        </p>
        <div className="flex flex-col gap-2 mb-8 items-start sm:items-center">
          <a
            href="tel:+447537149523"
            aria-label="Call First Response Drainage on 07537 149523"
            // className="flex gap-x-2 place-content-center w-full font-bold text-fr-white transition-colors duration-300 bg-fr-accent-one px-6 py-4 rounded-sm h-fit hover:bg-fr-accent-one-dark ring-1 ring-inset ring-fr-white max-w-80 tracking-tight"
            className="
          inline-flex items-center justify-center gap-3
          w-full max-w-80 min-h-14
          rounded-sm px-6 py-4
          bg-fr-accent-one text-fr-white
          text-lg font-bold tracking-tight
          ring-1 ring-inset ring-fr-white
          hover:bg-fr-primary-dark
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-fr-white
          motion-safe:transition-colors duration-300
        "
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
          {/* <Link
                      href="/contact"
                      className="text-fr-white max-w-80 text-center font-bold"
                    >
                      Request a callout online
                    </Link> */}
          {/* <a
                      href="tel:+447537149523"
                      aria-label="Call First Response Drainage on 07537149523"
                      className="text-fr-white border-2 border-fr-accent-two px-8 py-4 rounded-sm mb-6 font-bold hover:bg-fr-primary-dark transition-colors duration-300 cursor-pointer w-full text-center max-w-60 text-sm sm:text-base grid place-content-center tracking-tight"
                    >
                      Call Now
                    </a> */}
        </div>
        {/* <p className="text-lg font-bold sm:text-center">
          Call Now 24/7 on{" "}
          <a
            href="tel:+447537149523"
            className="hover:text-fr-accent-two w-fit transition-colors duration-150"
          >
            07537149523
          </a>
        </p> */}
        <p className="font-bold sm:text-center">
          Email us on{" "}
          <a
            href="mailto:info@1stresponsedrainage.co.uk"
            className="hover:text-fr-accent-two w-fit transition-colors duration-150"
          >
            info@1stresponsedrainage.co.uk
          </a>
        </p>
      </div>
      <div className="max-w-300 mx-auto">
        <div className="w-[80%] bg-fr-light-grey mx-auto -translate-y-16 shadow-lg rounded-xl">
          <ContactForm />
        </div>
      </div>
      <Cta
        heading="Have a Drainage Emergency?"
        paragraph="If you're experiencing drainage issues don't hesitate to contact us immedietly. We're available 24/7, either use the contact form above or call us on our emergeny mobile number."
        classes={true}
      />
      <HomeCoverage classes={true} />
    </main>
  );
}
