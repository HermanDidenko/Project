using System.Net;

namespace BookLibrary.Exceptions
{
    public class ValidationException : AppException
    {
        public ValidationException(string message)
            : base(message, (int)HttpStatusCode.BadRequest)
        {
        }
    }
}
