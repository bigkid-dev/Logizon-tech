import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Mail, MapPin, Trash2 } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { company } from "@/lib/content";

/**
 * Privacy policy for the ExamSling Parent mobile app.
 *
 * This page exists to satisfy the Google Play Console requirement for a
 * publicly reachable privacy policy URL (and the Data safety form's
 * account-deletion URL, which points at the #data-deletion anchor below).
 *
 * Two rules when editing:
 *  1. The policy must stay truthful about what the shipped build actually does.
 *     If a data flow below stops being accurate, change the prose — not just
 *     the Play Console form, which Google cross-checks against this page.
 *  2. Bump `policy.effectiveDate` and `policy.version` on every change.
 */
const policy = {
  appName: "ExamSling Parent",
  publisher: company.name,
  effectiveDate: "4 December 2026",
  version: "1.0",
  email: company.email,
  location: company.location,
} as const;

/** Section ids and headings live here so the contents list can never drift. */
const SECTIONS = {
  about: "Who this policy is for",
  summary: "The short version",
  collect: "Information the app collects",
  "not-collected": "What the app does not collect",
  where: "Where the data lives",
  use: "How the information is used",
  notifications: "Push notifications",
  roles: "Your school is the data controller",
  sharing: "Who we share information with",
  retention: "How long data is kept",
  security: "How data is protected",
  children: "Children's privacy",
  rights: "Your rights",
  "data-deletion": "Deleting your account and your data",
  changes: "Changes to this policy",
  contact: "Contact us",
} as const;

type SectionId = keyof typeof SECTIONS;

export const metadata: Metadata = {
  title: "ExamSling Parent app — Privacy Policy",
  description:
    "How the ExamSling Parent app handles parent and student information: what it collects, where the data lives, who it is shared with, how long it is kept, and how to delete your account.",
  alternates: { canonical: "/products/examsling/privacy" },
  openGraph: {
    title: "ExamSling Parent app — Privacy Policy",
    description:
      "What the ExamSling Parent app collects, where it is stored, and how to delete your account and data.",
    url: "/products/examsling/privacy",
  },
};

function Section({
  id,
  children,
}: {
  id: SectionId;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E1B4B]">
        {SECTIONS[id]}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-600">
        {children}
      </div>
    </section>
  );
}

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5">
          <span
            aria-hidden
            className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#6C5CE7]"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ExamSlingPrivacyPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="ExamSling Parent app"
        title="Privacy Policy"
        highlight="Privacy"
        intro={`How the ${policy.appName} app handles your information — what it collects, where it is stored, who can see it, and how to have it deleted.`}
      />

      <div className="mx-auto max-w-3xl px-6 py-16 md:py-20 lg:px-8">
        {/* Document meta */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-slate-200/80 bg-[#FAFBFF] px-6 py-5 text-sm">
          <span className="flex items-center gap-2 font-semibold text-[#1E1B4B]">
            <ShieldCheck className="h-4 w-4 text-[#6C5CE7]" aria-hidden />
            {policy.appName}
          </span>
          <span className="text-slate-600">
            Effective{" "}
            <time dateTime="2026-12-04">{policy.effectiveDate}</time>
          </span>
          <span className="text-slate-600">Version {policy.version}</span>
        </div>

        {/* Contents */}
        <nav aria-label="Contents" className="mt-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#6C5CE7]">
            Contents
          </h2>
          <ol className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            {(Object.keys(SECTIONS) as SectionId[]).map((id, i) => (
              <li key={id} className="flex gap-2">
                <span className="text-slate-400">{i + 1}.</span>
                <a
                  href={`#${id}`}
                  className="text-slate-600 transition-colors hover:text-[#6C5CE7]"
                >
                  {SECTIONS[id]}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="mt-14 space-y-12">
          <Section id="about">
            <p>
              This policy applies to <strong>{policy.appName}</strong>, the
              mobile app for parents and guardians published by{" "}
              {policy.publisher} for Android and iOS. It explains what the app
              does with your information and with the student information it
              shows you.
            </p>
            <p>
              The app is used alongside ExamSling, the school management system
              your child&apos;s school runs on its own premises. If you are
              looking for how ExamSling itself works, see the{" "}
              <Link
                href="/products/examsling"
                className="font-semibold text-[#1E1B4B] underline decoration-[#6C5CE7]/40 underline-offset-2 hover:text-[#6C5CE7]"
              >
                ExamSling product page
              </Link>
              .
            </p>
            <p>
              Using the app means you accept this policy. If you do not accept
              it, please do not use the app — ask your school for results, fee
              statements and notices directly instead.
            </p>
          </Section>

          <Section id="summary">
            <Bullets
              items={[
                "The app exists for one purpose: to show you your own child's results, fee position and school notices.",
                "We do not sell your information, and the app carries no advertising and no advertising identifiers.",
                "Your child's academic and financial records belong to the school. The school decides what is published to the app and when.",
                "You can ask us to delete your parent account at any time — see section 14.",
              ]}
            />
          </Section>

          <Section id="collect">
            <p>The app collects only what it needs to do its job.</p>

            <h3 className="pt-2 font-semibold text-[#1E1B4B]">
              Account information
            </h3>
            <Bullets
              items={[
                "Your name, as the school holds it on your child's record.",
                "Your email address and/or phone number, used to sign you in and to reach you about the account.",
                "Your password, stored only as a one-way hash — never in a form that we or the school can read back.",
                "The link between your account and your child's student record, so the app knows whose results to show you.",
              ]}
            />

            <h3 className="pt-2 font-semibold text-[#1E1B4B]">
              Student information shown to you
            </h3>
            <p>
              The app displays information the school has already recorded about
              your child and chosen to release: examination and term results,
              attendance, fee schedules, amounts paid and outstanding balances,
              receipts, and school announcements. The app reads this
              information; it does not create it.
            </p>

            <h3 className="pt-2 font-semibold text-[#1E1B4B]">
              Device and diagnostic information
            </h3>
            <Bullets
              items={[
                "Device model, operating system version and app version, so we can reproduce faults you report.",
                "A push notification token issued by Google or Apple, so notices and fee reminders can reach your device.",
                "Crash reports and error logs, which record what the app was doing when it failed.",
              ]}
            />
          </Section>

          <Section id="not-collected">
            <p>
              The app does not request, read or transmit any of the following:
            </p>
            <Bullets
              items={[
                "Your location — the app has no location permission.",
                "Your contacts, call logs, SMS messages or installed-app list.",
                "Your photos, camera roll, microphone or files, except a document you deliberately choose to attach to a message to the school.",
                "Advertising identifiers. There is no advertising, no ad SDK and no tracking across other apps or websites.",
                "Payment card details. The app does not take payments; fees are paid through the school.",
              ]}
            />
            <p>
              We do not sell or rent personal information, and we do not share
              it with data brokers, advertisers or analytics networks that would
              use it for their own purposes.
            </p>
          </Section>

          <Section id="where">
            <p>
              ExamSling is built to run on a school&apos;s own network. Your
              child&apos;s academic, attendance and bursary records are held on
              the school&apos;s own server, on the school&apos;s premises, under
              the school&apos;s control — not in a central database owned by us.
            </p>
            <p>
              For the app to reach you off the school network, a small amount of
              data has to travel: your account credentials, your push
              notification token, and the specific items the school has released
              to parents. That traffic is encrypted in transit and is handled by
              servers operated by {policy.publisher} on the school&apos;s behalf
              purely to deliver it to your device. We do not mine it, profile
              you with it, or use it for any purpose of our own.
            </p>
            <p>
              Where that service and our sub-processors are hosted outside
              Nigeria, the transfer is made on the school&apos;s instructions and
              under contractual terms requiring the same protections described
              in this policy.
            </p>
          </Section>

          <Section id="use">
            <p>We use the information described above only to:</p>
            <Bullets
              items={[
                "sign you in and keep your session secure;",
                "show you your own child's results, attendance, fee position and school notices;",
                "send you notifications the school has authorised, such as a released result or a fee due date;",
                "answer your support requests and fix faults you report;",
                "protect the service — detecting unusual sign-in activity, abuse or attempts to reach another family's records;",
                "meet a legal obligation where one applies.",
              ]}
            />
            <p>
              We do not use your information to build advertising profiles, and
              we do not make automated decisions about you that have legal
              effects.
            </p>
          </Section>

          <Section id="notifications">
            <p>
              Notifications are delivered through Firebase Cloud Messaging
              (Google) on Android and the Apple Push Notification service on
              iOS. To do that, your device is issued a token which we store
              against your account. The token identifies a device, not a person,
              and we use it for nothing but delivery.
            </p>
            <p>
              You can turn notifications off at any time in your device
              settings. The rest of the app keeps working; you will simply need
              to open it to see new information.
            </p>
          </Section>

          <Section id="roles">
            <p>
              Under the Nigeria Data Protection Act 2023, your child&apos;s
              school is the <strong>data controller</strong> for student records
              — it decides what is recorded, what is released to parents and how
              long it is kept. {policy.publisher} is a{" "}
              <strong>data processor</strong>: we build and maintain the
              software and act on the school&apos;s instructions.
            </p>
            <p>
              This matters when you want something changed. A wrong mark, a fee
              balance you dispute, or a record that names the wrong guardian is
              the school&apos;s to correct, and the school is the fastest route
              to a fix. Anything about the app itself — your login, a crash, a
              deletion request for your parent account — comes to us.
            </p>
          </Section>

          <Section id="sharing">
            <p>
              Your information is shared only in these circumstances, and never
              for payment:
            </p>
            <Bullets
              items={[
                <>
                  <strong>With your child&apos;s school.</strong> School staff
                  see that you hold a parent account and what you are entitled
                  to view.
                </>,
                <>
                  <strong>With service providers who operate the app.</strong>{" "}
                  Google and Apple for push notification delivery and app
                  distribution, and our hosting and error-reporting providers.
                  They are bound to use the data only to provide that service.
                </>,
                <>
                  <strong>Where the law requires it.</strong> In response to a
                  valid legal demand, or to protect someone&apos;s safety. We
                  tell the school unless we are prohibited from doing so.
                </>,
                <>
                  <strong>On a change of ownership.</strong> If our business is
                  transferred, obligations under this policy transfer with it,
                  and you will be told before anything about this policy changes
                  for you.
                </>,
              ]}
            />
          </Section>

          <Section id="retention">
            <Bullets
              items={[
                "Your parent account is kept while your child is enrolled and you are using the app. Delete it and it goes, as described in section 14.",
                "Student academic and financial records are kept by the school for as long as the school's own retention policy and Nigerian education and accounting rules require. That period is the school's to set.",
                "Push notification tokens are removed when you sign out, uninstall the app, or when Google or Apple invalidate them.",
                "Crash and error logs are kept for up to 12 months, then deleted.",
                "Security and sign-in logs are kept for up to 12 months so we can investigate account misuse.",
              ]}
            />
          </Section>

          <Section id="security">
            <Bullets
              items={[
                "Traffic between the app and the server is encrypted in transit with TLS.",
                "Passwords are stored as one-way hashes; nobody at the school or at Logizon can read your password.",
                "Access is scoped — a parent account can reach only the records of the child or children linked to it.",
                "School staff accounts are role-limited, so a bursar sees bursary data and a teacher sees their own classes.",
                "The school's server takes automatic backups, which the school holds.",
              ]}
            />
            <p>
              No system is perfectly secure. If a breach affects your
              information, we will inform the school and support its
              notification to you and to the Nigeria Data Protection Commission
              as the Act requires.
            </p>
          </Section>

          <Section id="children">
            <p>
              The app is for parents and guardians, who must be 18 or over. It
              is not directed at children and we do not knowingly create
              accounts for them.
            </p>
            <p>
              The app does display information about a child — your own. That
              information reaches you because your child&apos;s school recorded
              it and released it to the guardian on file. Students themselves
              use the separate ExamSling student portal on the school network,
              not this app.
            </p>
          </Section>

          <Section id="rights">
            <p>
              Under the Nigeria Data Protection Act 2023 you have the right to:
            </p>
            <Bullets
              items={[
                "ask what personal information is held about you and get a copy;",
                "have inaccurate information corrected;",
                "ask for information to be deleted, where no legal or academic retention duty requires it to be kept;",
                "object to or ask us to restrict a particular use of your information;",
                "withdraw consent you previously gave, such as consent to notifications;",
                "complain to the Nigeria Data Protection Commission if you believe your rights have been ignored.",
              ]}
            />
            <p>
              Write to us at{" "}
              <a
                href={`mailto:${policy.email}`}
                className="font-semibold text-[#1E1B4B] underline decoration-[#6C5CE7]/40 underline-offset-2 hover:text-[#6C5CE7]"
              >
                {policy.email}
              </a>{" "}
              and we will respond within 30 days. Where the request concerns
              student records the school controls, we will pass it to the school
              and tell you that we have.
            </p>
          </Section>

          {/* The Play Console "Data deletion" URL points at this anchor. Keep the id. */}
          <Section id="data-deletion">
            <div className="rounded-2xl border border-slate-200/80 bg-[#FAFBFF] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#6C5CE7]">
                  <Trash2 className="h-5 w-5" aria-hidden />
                </div>
                <p className="font-display text-base font-bold text-[#1E1B4B]">
                  How to request deletion
                </p>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                Email{" "}
                <a
                  href={`mailto:${policy.email}?subject=ExamSling%20Parent%20app%20—%20account%20deletion%20request`}
                  className="font-semibold text-[#1E1B4B] underline decoration-[#6C5CE7]/40 underline-offset-2 hover:text-[#6C5CE7]"
                >
                  {policy.email}
                </a>{" "}
                with the subject{" "}
                <strong className="text-[#1E1B4B]">
                  &ldquo;Account deletion request&rdquo;
                </strong>
                , sent from the email address on your account, and include your
                name, your child&apos;s school and your child&apos;s name or
                exam number. We acknowledge within 7 days and complete the
                deletion within 30 days.
              </p>
            </div>

            <p className="pt-2">
              <strong className="text-[#1E1B4B]">What gets deleted.</strong>{" "}
              Your parent account and sign-in credentials, the link between your
              account and your child&apos;s record, your push notification
              tokens, and your app preferences. Once this is done the app can no
              longer sign you in.
            </p>
            <p>
              <strong className="text-[#1E1B4B]">What stays.</strong> Your
              child&apos;s academic, attendance and financial records stay with
              the school. They are the school&apos;s records, held on the
              school&apos;s server, and deleting your app account does not and
              cannot erase them — the school is required to keep them. To ask
              the school to delete a student record, contact the school
              directly. We may also keep a minimal record of the deletion
              request itself, and any transaction records the law requires us to
              retain.
            </p>
            <p>
              Uninstalling the app stops notifications and clears the data on
              your phone, but it does not delete your account. Use the request
              above for that.
            </p>
          </Section>

          <Section id="changes">
            <p>
              When this policy changes we update the effective date and version
              at the top of this page. If a change materially affects how your
              information is handled, we will give notice in the app or by email
              before it takes effect. The current version always lives at this
              address:
            </p>
            <p className="break-all rounded-xl bg-slate-50 px-4 py-3 font-mono text-sm text-[#1E1B4B]">
              https://www.logizon.com.ng/products/examsling/privacy
            </p>
          </Section>

          <Section id="contact">
            <p>
              Questions about this policy, or about how the app handles your
              information:
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                <a
                  href={`mailto:${policy.email}`}
                  className="font-semibold text-[#1E1B4B] hover:text-[#6C5CE7]"
                >
                  {policy.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin
                  className="h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden
                />
                {policy.publisher}, {policy.location}
              </li>
            </ul>
            <p>
              For anything about your child&apos;s marks, attendance or fees,
              your school holds those records and is the quicker route.
            </p>
          </Section>
        </article>
      </div>
    </div>
  );
}
