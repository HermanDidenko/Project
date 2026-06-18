using System.Net;

namespace BookLibrary.Exceptions
{
    public class UserAlreadyExistsException : AppException
    {
        public UserAlreadyExistsException(string userName)
            : base($"User '{userName}' already exists.", (int)HttpStatusCode.Conflict)
        {
        }
    }
}
