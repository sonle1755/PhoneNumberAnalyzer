using Microsoft.AspNetCore.Mvc;

namespace PhoneNumberAnalyzer.Api.Controllers;

[ApiController]
public abstract class ApiControllerBase : ControllerBase
{
    protected ActionResult<T> OrNotFound<T>(T? value)
        where T : class => value ?? (ActionResult<T>)NotFound();

    protected ActionResult<T> OrNotFound<T>(T? value, string detail)
        where T : class =>
        value
        ?? (ActionResult<T>)
            NotFound(
                new ProblemDetails
                {
                    Status = StatusCodes.Status404NotFound,
                    Title = "Resource not found",
                    Detail = detail,
                }
            );

    protected ActionResult<T> OrNotFound<T>(T? value)
        where T : struct => value is { } v ? v : NotFound();
}
