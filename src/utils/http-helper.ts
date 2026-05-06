export interface HttpResponse {
  statusCode: number,
  body: any
};

export const OK = async (data: any): Promise<HttpResponse> => {
  return {
    statusCode: 200,
    body: data,
  };
};

export const Created = async (data: any): Promise<HttpResponse> => {
  return {
    statusCode: 201,
    body: {
      message: "sucessfull",
      data
    },
  };
};

export const NoContent = async (): Promise<HttpResponse> => {
  return {
    statusCode: 204,
    body: null,
  };
};

export const NotFound = async (data?: any): Promise<HttpResponse> => {
  const response = data ? data : { message: "ID inválido ou inexistente" };
  return {
    statusCode: 404,
    body: response,
  };
};

export const BadRequest = async (data?: any): Promise<HttpResponse> => {
  const response = data ? data : { message: "Campos obrigatórios" }
  return {
    statusCode: 400,
    body: response,
  };
};