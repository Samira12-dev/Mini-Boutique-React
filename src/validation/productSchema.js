import * as yup from 'yup';

export const productSchema = yup.object({
  name: yup.string().required('Le nom est obligatoire'),
  price: yup
    .number()
    .typeError('Le prix doit être un nombre')
    .positive('Le prix doit être supérieur à 0')
    .required('Le prix est obligatoire'),
  category: yup.string().required('La catégorie est obligatoire'),
  image: yup
    .string()
    .url("Veuillez entrer une URL d'image valide")
    .required("L'URL de l'image est obligatoire"),
});