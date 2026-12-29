import './App.css';
import Avatar from './component/Avatar.js';
import Detail from './component/Detail.js';
import MyButton from './component/MyButton.js';
import Product from './component/Product.js';

function App() {
  return (
    <div className='App'>
      <h1>My First App</h1>
      <MyButton></MyButton>
      <MyButton></MyButton>
      <h1>Avatar</h1>
      <Avatar></Avatar>
      <h1>Danh sách sản phẩm</h1>
      <div style={{ display: 'inline-flex' }}>
        <Product></Product>
        <Product></Product>
        <Product></Product>
      </div>
      <h1>Chi tiết cáp type c hoco</h1>
      <Detail></Detail>
    </div>
  );
}

export default App;
