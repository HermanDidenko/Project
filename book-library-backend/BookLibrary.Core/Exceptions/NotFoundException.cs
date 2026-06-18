using System.Net;

namespace BookLibrary.Exceptions
{
    public class NotFoundException : AppException
    {
        public NotFoundException(string resource, object key)
            : base($"{resource} with identifier '{key}' was not found.",
                   (int)HttpStatusCode.NotFound)
        {
        }
    }
}
