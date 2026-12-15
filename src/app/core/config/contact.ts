import { PROFILE } from '../../data/profile';

/** Ruta de la función serverless que envía el formulario. */
export const CONTACT_API_URL = '/api/contact';

/** Correo de respaldo para el estado de error: el mismo del perfil. */
export const CONTACT_EMAIL = PROFILE.email;
