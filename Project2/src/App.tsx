import TreeTable from './components/TreeTable/TreeTable'
import { sampleData } from './data/sampleData'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Inventory Tree Table
        </h1>

        <TreeTable data={sampleData} />
      </div>
    </div>
  )
}
