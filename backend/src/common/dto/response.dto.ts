export class ResponseDto<T> {
  message: string;
  status: 'success' | 'error';
  data: T;

  constructor(message: string, status: 'success' | 'error', data: T) {
    this.data = data;
    this.message = message;
    this.status = status;
  }
}
