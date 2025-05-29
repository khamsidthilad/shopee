import React, { useEffect, useState } from 'react';
import { SearchOutlined, PrinterOutlined } from '@ant-design/icons';
import { Table, Input, Button } from 'antd';
import { IProductItem } from '../../../types/admin/product/product';
import product from '../../../api/product';
import { getAllProductHeader } from "./column/header";

const ReportProduct: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [data, setData] = useState<IProductItem[]>([]);
  const [loading, setLoading] = useState(false);

  const filteredData = data.filter(item =>
    item.pro_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.pro_detail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.pro_id?.toString().includes(searchTerm.toLowerCase())
  );

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await product.getProduct();
      setData(res.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Product Report</h1>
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
          placeholder="Search products..."
          prefix={<SearchOutlined />}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          allowClear
          className="w-64"
        />
      </div>

      <Table
        loading={loading}
        columns={getAllProductHeader()}
        dataSource={filteredData}
        rowKey="pro_id"
        pagination={{ 
          pageSize: 10, 
          showTotal: (total) => `Total: ${total} products` 
        }}
      />
    </div>
  );
};

export default ReportProduct;