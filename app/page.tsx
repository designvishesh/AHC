import AhcCard from "./components/AhcCard";

export default function Home() {
  return (
    <div className="flex flex-1 flex-wrap items-start justify-center gap-8 bg-zinc-50 p-8">
      <AhcCard
        title="MB Pack 1 - MediBuddy Health Wealth Package"
        reportsIn="Reports in 10-12 hrs"
        testsCount={90}
        testItems={["Cholesterol - Total", "Vitamin D"]}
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
        testItems={["Cholesterol - Total", "Vitamin D"]}
        moreTestsCount={87}
        includes={["Radiology"]}
        availableAt={["Center", "Home"]}
        fasting="07-08 Hrs"
        price="₹0/-"
        originalPrice="₹5299"
        discountLabel="23% OFF"
        unavailablePincode="400001"
      />
    </div>
  );
}
