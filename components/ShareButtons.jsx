"use client";
import { FaShare } from "react-icons/fa";
import {
    FacebookShareButton,
    EmailShareButton,
    WhatsappShareButton,
    TwitterShareButton,
    FacebookIcon,
    TwitterIcon,
    WhatsappIcon,
    EmailIcon,
} from "react-share";

const ShareButtons = ({ property }) => {
    const shareUrl = `${process.env.NEXT_PUBLIC_DOMAIN}/properties/${property._id}`;
    return (
        <>
            <h3 className="text-xl font-bold pt-2 text-center">
                Share this Property
            </h3>
            <div className="flex gap-3 justify-center pb-5">
                <FacebookShareButton
                    hashtag={`#${property.type.replace(/\s/g, "")}ForRent`}
                    quote={property.name}
                    url={shareUrl}
                >
                    <FacebookIcon size={40} round={true} />
                </FacebookShareButton>

                <TwitterShareButton
                    hashtags={[`${property.type.replace(/\s/g, "")}ForRent`]}
                    title={property.name}
                    url={shareUrl}
                >
                    <TwitterIcon size={40} round={true} />
                </TwitterShareButton>

                <WhatsappShareButton title={property.name} url={shareUrl}>
                    <WhatsappIcon size={40} round={true} />
                </WhatsappShareButton>

                <EmailShareButton
                    body={`Check out this property listing: ${shareUrl}`}
                    url={shareUrl}
                    subject={property.name}
                >
                    <EmailIcon size={40} round />
                </EmailShareButton>
            </div>
        </>
    );
};

export default ShareButtons;
