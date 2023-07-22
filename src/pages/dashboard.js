import AppLayout from "@/src/layout"

export default function Dashboard() {
  return (
    <>
      <div className="block items-center justify-between border-b border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 sm:flex">
        <div className="mb-1 w-full">
          <div className="mb-4">
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">
              This is the db page.
            </h1>
          </div>
        </div>
      </div>
    </>
  )
}
Dashboard.getLayout = function getLayout(page) {
  return (
    <AppLayout
      breadcumb={[
        {
          name: "Dashboard",
          link: "/",
        },
      ]}
    >
      {page}
    </AppLayout>
  )
}
