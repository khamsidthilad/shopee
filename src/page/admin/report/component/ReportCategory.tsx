import React, { useEffect, useState } from "react";
import { getCategoryHeader } from "../column/header";
import { Table, Button, Input } from "antd";
import { PrinterOutlined, SearchOutlined } from "@ant-design/icons";
import { ICategory } from "../../../../types/admin/product/product";
import category from "../../../../api/category";

const ReportCategory: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<ICategory[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = data.filter(item =>
    Object.values(item).some(value =>
      value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handlePrint = () => {
    window.print();
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await category.getCategory();
      setData(res.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Category Report</h1>
        <Button 
          type="primary" 
          icon={<PrinterOutlined />} 
          onClick={handlePrint}
          disabled={loading || filteredData.length === 0}
        >
          Print
        </Button>
      </div>

      <div className="mb-4">
        <Input
          placeholder="Search..."
          prefix={<SearchOutlined />}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          allowClear
          className="w-64"
        />
      </div>

      <Table
        loading={loading}
        columns={getCategoryHeader()}
        dataSource={filteredData}
        rowKey={(record) => record.id || record.cate_id}
        pagination={{ pageSize: 10, showTotal: (total) => `Total: ${total}` }}
      />
    </div>
  );
};

export default ReportCategory;