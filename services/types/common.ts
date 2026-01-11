export interface Response{
    status:number;
    message:string;
    data?:any;
    error?:any;
}

export interface Partisipant {
  email?: string;
  createdAt?: string;
  username?: string;
  _id?: string;
  __v?: number;
}