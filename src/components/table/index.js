import { Table } from "flowbite-react"
import React from "react"

const CustomTable = ({ columns, tableBody }) => {
  return (
    <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
      <Table.Head className="bg-gray-100 dark:bg-gray-700">
        {columns.map((col) => (
          <Table.HeadCell key={col.id}>{col.name}</Table.HeadCell>
        ))}
      </Table.Head>
      <Table.Body className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
        {tableBody}
      </Table.Body>
    </Table>
  )
}

export default CustomTable
