package hristo.bg.beans;

import javax.annotation.PostConstruct;
import javax.enterprise.context.RequestScoped;
import javax.inject.Named;
import java.io.Serializable;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Named
@RequestScoped
public class StartPageBean implements Serializable {

    private LocalDateTime now;

    @PostConstruct
    public void init() {
        now = LocalDateTime.now();
    }

    public String getCurrentTime() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm:ss");
        return now.format(formatter);
    }

    public void refresh() {
        now = LocalDateTime.now();
    }

    public String goToMain() {
        return "main";
    }
}
