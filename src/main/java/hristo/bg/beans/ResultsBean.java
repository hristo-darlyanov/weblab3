package hristo.bg.beans;

import hristo.bg.dto.ResultDTO;
import hristo.bg.service.ResultService;

import javax.annotation.PostConstruct;
import javax.enterprise.context.ApplicationScoped;
import javax.inject.Inject;
import javax.inject.Named;
import java.io.Serializable;
import java.util.List;

@Named
@ApplicationScoped
public class ResultsBean implements Serializable {

    @Inject
    private ResultService resultService;

    private List<ResultDTO> results;

    @PostConstruct
    public void init() {
        reload();
    }

    public void reload() {
        if (resultService != null) {
            results = resultService.findAll();
        }
    }

    public List<ResultDTO> getResults() {
        return results;
    }
}
