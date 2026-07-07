import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { productSchema } from '../validation/productSchema';

export default function AddProduct({ addProduct }) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(productSchema),
  });

  const onSubmit = (data) => {
    addProduct(data);
    reset();
    navigate('/products');
  };
  

  return (
    <div className="add-product-page">
      <form className="add-product-form" onSubmit={handleSubmit(onSubmit)}>
        <h2>Add a product</h2>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input id="name" type="text" {...register('name')} />
          {errors.name && <p className="error-msg">{errors.name.message}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="price">Price</label>
          <input id="price" type="number" step="0.01" {...register('price')} />
          {errors.price && <p className="error-msg">{errors.price.message}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select id="category" {...register('category')}>
            <option value="">-- Choose --</option>
            <option value="Fashion">Fashion</option>
            <option value="Beauty">Beauty</option>
            <option value="Accessories">Accessories</option>
            <option value="Sports">Sports</option>
            <option value="Home">Home</option>
          </select>
          {errors.category && <p className="error-msg">{errors.category.message}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="image">URL an image</label>
          <input id="image" type="text" placeholder="https://..." {...register('image')} />
          {errors.image && <p className="error-msg">{errors.image.message}</p>}
        </div>

        <button type="submit" className="btn-submit">Add the product</button>
      </form>
    </div>
  );
}