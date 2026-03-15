import LeadTable from '@/components/LeadTable';

export const metadata = {
  title: 'Admin Dashboard - DDS & Associates',
  description: 'Admin panel to view and manage client inquiries and leads.',
};

export default function AdminPage() {
  return (
    <>
      {/* Header */}
      <section className="gradient-navy py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Lead Dashboard</h1>
              <p className="text-gray-300">Manage and track all client inquiries</p>
            </div>
            <div className="mt-4 sm:mt-0 flex items-center space-x-2 px-4 py-2 rounded-xl glass text-white text-sm">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span>Admin Panel</span>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="py-10" style={{ background: 'var(--gray-light)', minHeight: '70vh' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadTable />
        </div>
      </section>
    </>
  );
}
