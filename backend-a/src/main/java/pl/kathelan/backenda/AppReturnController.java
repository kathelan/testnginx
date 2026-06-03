package pl.kathelan.backenda;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.servlet.view.RedirectView;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.Instant;
import java.util.Map;

@Controller
public class AppReturnController {

    @GetMapping("/api-a/health")
    @ResponseBody
    public Map<String, String> health() {
        return Map.of(
                "app", "backend-a",
                "runtime", "spring-boot",
                "status", "ok"
        );
    }

    @PostMapping(path = "/app-a/return", consumes = MediaType.APPLICATION_FORM_URLENCODED_VALUE)
    public RedirectView returnFromApplicationB(
            @RequestParam(defaultValue = "missing-first-id") String firstId,
            @RequestParam(defaultValue = "missing-second-id") String secondId,
            @RequestParam(defaultValue = "UNKNOWN_FORM") String formName,
            @RequestParam(defaultValue = "unknown") String result
    ) {
        String redirectUrl = UriComponentsBuilder
                .fromPath("/app-a/client-context")
                .queryParam("returnMode", "POST_HANDLED_BY_SPRING_BACKEND_A")
                .queryParam("firstId", firstId)
                .queryParam("secondId", secondId)
                .queryParam("formName", formName)
                .queryParam("result", result)
                .queryParam("handledBy", "spring-backend-a")
                .queryParam("handledAt", Instant.now().toString())
                .build()
                .encode()
                .toUriString();

        RedirectView redirectView = new RedirectView(redirectUrl);
        redirectView.setStatusCode(HttpStatus.SEE_OTHER);
        return redirectView;
    }
}
