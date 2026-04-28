import { Platform } from 'react-native';

import axios from 'axios';

// Android emulator routes localhost to the host machine via 10.0.2.2
const API_BASE_URL =
  Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

export class HttpClient<Payload extends object, Response extends object> {
  private url: string;
  private data?: Payload;
  private headers?: Record<string, string>;

  constructor(
    endpoint: string,
    data?: Payload,
    headers?: Record<string, string>,
  ) {
    this.url = `${API_BASE_URL}${endpoint}`;
    this.data = data;
    this.headers = headers;
  }

  public async get(): Promise<Response> {
    const response = await axios.get<Response>(this.url, {
      headers: this.headers,
    });
    return response.data;
  }

  public async post(): Promise<Response> {
    const response = await axios.post<Response>(this.url, this.data, {
      headers: this.headers,
    });
    return response.data;
  }

  public async put(): Promise<Response> {
    const response = await axios.put<Response>(this.url, this.data, {
      headers: this.headers,
    });
    return response.data;
  }

  public async delete(): Promise<Response> {
    const response = await axios.delete<Response>(this.url, {
      headers: this.headers,
    });
    return response.data;
  }

  public async patch(): Promise<Response> {
    const response = await axios.patch<Response>(this.url, this.data, {
      headers: this.headers,
    });
    return response.data;
  }
}
