import StatCard from "../components/StatCard";
import TransactionTable from "../components/TransactionTable";

export default function Dashboard() {
  return (
    <main className="container mx-auto px-6 py-10 flex-grow">
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Ringkasan Bulan Ini</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Saldo" amount="Rp 15.500.000" desc="↑ 12% dari bulan lalu" color="border-blue-500" />
          <StatCard title="Pemasukan" amount="Rp 5.000.000" desc="Gaji & Freelance" color="border-green-500" />
          <StatCard title="Pengeluaran" amount="Rp 2.200.000" desc="Makan, Transport, Belanja" color="border-red-500" />
        </div>
      </section>
      
      <TransactionTable />
    </main>
  );
}