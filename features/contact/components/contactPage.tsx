export const dynamic = "force-static";

export default async function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
              {new Date().toLocaleTimeString()}

      <div className="mx-auto max-w-6xl">
        <h1 className="text-center text-4xl font-bold">
          Contact Us
        </h1>
        <p className="mt-3 text-center text-gray-600">
          We are here to help you with shopping experience.
        </p>
        <div className="mt-10 grid gap-10 md:grid-cols-1 justify-center text-center">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Get in Touch</h2>
            <div>
              <h3 className="font-semibold">
                Email
              </h3>
                <p className="text-gray-600">
                   support@dummy.com
                </p>
            </div>
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-gray-600">+91 ********</p>
            </div>
             <div>
              <h3 className="font-semibold">Address</h3>
              <p className="text-gray-600">Vijayawada, India</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}