export interface User  {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
   password: string;
  bio?: string;           
  profileImage?: string;   
  address?: string;       
  fieldOfStudy?: string;  
  role?: string; 
   access_token: string;
  refresh_token: string;          
}
