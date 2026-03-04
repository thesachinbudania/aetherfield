'use client';
import { CallToAction } from "../cta";

export function CtaAbout() {
    return (
        <CallToAction
            buttonTitle="View Open Roles"
            heading="We're hiring! Want to join the team?"
            lightBg={false}
            onClick={() => window.location.href = "/careers"}
        />
    )
}