
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useProducts } from '../../context/ProductContext';
import ImageInput from '../../components/form/ImageInput';
import RichTextEditor from '../../components/form/RichTextEditor';

const ProductSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  price: Yup.number().typeError('Price must be a number').moreThan(0, 'Price must be greater than 0').required('Price is required'),
  stock: Yup.number().typeError('Stock must be a number').min(0, 'Stock must be 0 or more').required('Stock is required'),
  imageUrl: Yup.string().required('Image is required'),
});

export default function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addProduct, updateProduct, getProductById } = useProducts();

  const isEdit = Boolean(id);
  const product = isEdit ? getProductById(id) : null;

  useEffect(() => {
    if (isEdit && !product) {
      navigate('/admin/products');
    }
  }, [isEdit, product, navigate]);

  const initialValues = product || {
    name: '',
    price: '',
    stock: '',
    imageUrl: '',
    description: '',
  };

  const handleSubmit = (values, { setSubmitting }) => {
    const payload = {
      ...values,
      price: Number(values.price),
      stock: Number(values.stock),
    };

    console.log('Product submit:', payload);

    if (isEdit) {
      updateProduct(id, payload);
    } else {
      addProduct(payload);
    }

    setSubmitting(false);
    navigate('/admin/products');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg p-6 sm:p-8 transition-all duration-300 hover:shadow-xl">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 tracking-tight">
          {isEdit ? 'Edit Product' : 'Add Product'}
        </h1>
        <Formik initialValues={initialValues} validationSchema={ProductSchema} enableReinitialize onSubmit={handleSubmit}>
          {({ values, setFieldValue, isSubmitting, touched, errors }) => (
            <Form className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Product Name
                </label>
                <Field
                  name="name"
                  type="text"
                  className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 
                    focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 
                    disabled:bg-gray-100"
                  placeholder="Enter product name"
                />
                <ErrorMessage
                  name="name"
                  component="p"
                  className="mt-1 text-sm text-red-500 font-medium"
                />
              </div>

        

<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
  <div>
    <label
      htmlFor="price"
      className="block text-sm font-medium text-gray-700 mb-1"
    >
      Price
    </label>
    <div className="relative">
      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
        PKR
      </span>
      <Field
        name="price"
        type="number"
        step="100"
        className="block w-full rounded-lg border border-gray-300 pl-14 py-2.5 text-gray-900 
          focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 
          disabled:bg-gray-100"
        placeholder="0.00"
      />
    </div>
    <ErrorMessage
      name="price"
      component="p"
      className="mt-1 text-sm text-red-500 font-medium"
    />
  </div>

  <div>
    <label
      htmlFor="stock"
      className="block text-sm font-medium text-gray-700 mb-1"
    >
      Stock
    </label>
    <Field
      name="stock"
      type="number"
      className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 
        focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 
        disabled:bg-gray-100"
      placeholder="0"
    />
    <ErrorMessage
      name="stock"
      component="p"
      className="mt-1 text-sm text-red-500 font-medium"
    />
  </div>
</div>


              {/* Image Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                <ImageInput
                  value={values.imageUrl}
                  onChange={(val) => setFieldValue('imageUrl', val)}
                  error={errors.imageUrl}
                  touched={touched.imageUrl}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <RichTextEditor
                  value={values.description}
                  onChange={(val) => setFieldValue('description', val)}
                  error={errors.description}
                  touched={touched.description}
                />
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row justify-end gap-4 pt-4">
                <button
                  type="button"
                  className="inline-flex justify-center px-6 py-2.5 bg-gray-200 text-gray-800 font-medium 
                    rounded-lg hover:bg-gray-300 transition-colors duration-200 shadow-sm hover:shadow-md 
                    transform hover:-translate-y-0.5"
                  onClick={() => navigate('/admin/products')}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex justify-center px-6 py-2.5 bg-indigo-600 text-white font-medium 
                    rounded-lg hover:bg-indigo-700 transition-colors duration-200 shadow-sm hover:shadow-md 
                    transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isEdit ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}