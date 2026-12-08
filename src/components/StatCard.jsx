export default function StatCard({ title, amount, desc, color }) {
  return (
    <div className={`bg-white rounded-xl shadow-sm p-6 border-l-4 ${color}`}>
      <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-gray-900">{amount}</h3>
      <p className="text-gray-500 text-sm mt-2 font-medium">{desc}</p>
    </div>
  );
}