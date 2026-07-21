import AhcCard from "../components/AhcCard";
import FamilyCarousel from "../components/FamilyCarousel";
import LandingHeader from "../components/LandingHeader";
import PackageSection from "../components/PackageSection";

const testItems = ["Cholesterol - Total", "Vitamin D"];

export default function AhcLandingPage() {
  return (
    <div className="mx-auto flex w-full max-w-[360px] flex-col items-start bg-white">
      <LandingHeader
        locationLabel="Home"
        address="560076, Billekahali, BG Road, B...."
        cartCount={4529}
      />

      <FamilyCarousel
        members={[
          { name: "Vinod Kumar", avatarSrc: "/ahc-landing-assets/avatar-generic-1.svg" },
          { name: "Katrina Kumar", avatarSrc: "/ahc-landing-assets/avatar-generic-2.svg" },
        ]}
      />

      <PackageSection
        label="Packages for :"
        name="Vinod Kumar"
        note="You are eligible for only 1 sponsored health check-up for this financial year. Please choose accordingly."
      >
        <AhcCard
          title="MB Pack 1 - MediBuddy Health Wealth Package"
          reportsIn="Reports in 10-12 hrs"
          testsCount={90}
          testItems={testItems}
          moreTestsCount={87}
          includes={["Radiology", "3 Consultation"]}
          availableAt={["Center"]}
          fasting="07-08 Hrs"
          price="₹0/-"
        />
        <AhcCard
          title="MB Pack 1 - MediBuddy Health Wealth Package"
          reportsIn="Reports in 10-12 hrs"
          testsCount={90}
          testItems={testItems}
          moreTestsCount={87}
          includes={["Radiology", "3 Consultation"]}
          availableAt={["Center"]}
          fasting="07-08 Hrs"
          price="₹0/-"
        />
      </PackageSection>

      <PackageSection label="Packages for :" name="Katrina Kumar">
        <AhcCard
          title="MB Pack 1 - MediBuddy Health Wealth Package"
          reportsIn="Reports in 10-12 hrs"
          testsCount={90}
          testItems={testItems}
          moreTestsCount={87}
          includes={["Radiology", "3 Consultation"]}
          availableAt={["Center"]}
          fasting="07-08 Hrs"
          price="₹0/-"
        />
        <AhcCard
          title="MB Pack 1 - MediBuddy Health Wealth Package"
          reportsIn="Reports in 10-12 hrs"
          testsCount={90}
          testItems={testItems}
          moreTestsCount={87}
          includes={["Radiology", "3 Consultation"]}
          availableAt={["Center"]}
          fasting="07-08 Hrs"
          price="₹0/-"
        />
      </PackageSection>

      <PackageSection
        label="Discounted Packages for :"
        name="Your Family Members"
        nameColor="text-[#004fb6]"
        background="bg-[#f1f7ff]"
      >
        {[0, 1, 2].map((i) => (
          <AhcCard
            key={i}
            title="MB Pack 1 - MediBuddy Health Wealth Package"
            reportsIn="Reports in 10-12 hrs"
            testsCount={90}
            testItems={testItems}
            moreTestsCount={87}
            includes={["Radiology", "3 Consultation"]}
            availableAt={["Center"]}
            fasting="07-08 Hrs"
            price="₹0/-"
            originalPrice="₹5299"
            discountLabel="23% OFF"
          />
        ))}
      </PackageSection>
    </div>
  );
}
