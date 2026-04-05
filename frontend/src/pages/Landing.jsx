import RoleCard from "../components/RoleCard";

export default function Landing() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-500 to-teal-400 flex flex-col items-center justify-center text-white px-4">
      <div className="w-full max-w-6xl text-center">

     
      <h1 className="text-4xl font-bold mb-4 text-center">
        Healthcare Certificate Verification
      </h1>

      <p className="mb-10 text-lg opacity-90">
        Detect Fake vs Real Medical Certificates using Blockchain
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">

        <RoleCard
          title="Admin Portal"
          desc="Approve Hospitals & Issue Certificates"
          path="/admin"
        />

        <RoleCard
          title="Patient Details"
          desc="View Patient Records"
          path="/patient"
        />

        <RoleCard
          title="Verify Certificate"
          desc="Check Authenticity of Certificate"
          path="/verify"
        />

      </div>
    </div>
     </div>
  );
}