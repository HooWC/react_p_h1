import { useParams } from 'react-router-dom'

const ProductDetail = () => {
  const { id } = useParams()
  
  return (
    <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>产品详情</h1>
      <p>产品ID: {id}</p>
      <p>此页面正在开发中...</p>
    </div>
  )
}

export default ProductDetail
