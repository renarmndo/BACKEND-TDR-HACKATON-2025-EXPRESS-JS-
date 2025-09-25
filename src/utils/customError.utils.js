export class CustomError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class BadRequest extends CustomError {
  constructor(message = "Bad Request") {
    super(message, 400);
  }
}

export class NotFoundError extends CustomError {
  constructor(message = "Resource Not Found") {
    super(message, 404);
  }
}

export class UnauthorizedError extends CustomError {
  constructor(message = "Unauthorized") {
    super(message, 401);
  }
}
