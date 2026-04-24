namespace Sportson_Intranet.Services;

public class JiraServiceException : Exception
{
    public int StatusCode { get; }

    public JiraServiceException(int statusCode, string message)
        : base(message)
    {
        StatusCode = statusCode;
    }
}