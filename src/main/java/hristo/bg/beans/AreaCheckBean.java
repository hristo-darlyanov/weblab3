package hristo.bg.beans;

import hristo.bg.dto.ResultDTO;
import hristo.bg.service.AreaCalculationService;
import hristo.bg.service.ResultService;

import javax.enterprise.context.SessionScoped;
import javax.inject.Inject;
import javax.inject.Named;
import java.io.Serializable;

@Named
@SessionScoped
public class AreaCheckBean implements Serializable {

    private Double x;
    private Double y;
    private Double r = 1.0;

    private Double clickX;
    private Double clickY;

    @Inject
    private AreaCalculationService areaCalculationService;

    @Inject
    private ResultsBean resultsBean;

    @Inject
    private ResultService resultService;

    public Double getX() {
        return x;
    }

    public void setX(Double x) {
        this.x = x;
    }

    public Double getY() {
        return y;
    }

    public void setY(Double y) {
        this.y = y;
    }

    public Double getR() {
        return r;
    }

    public void setR(Double r) {
        this.r = r;
    }

    public Double getClickX() {
        return clickX;
    }

    public void setClickX(Double clickX) {
        this.clickX = clickX;
    }

    public Double getClickY() {
        return clickY;
    }

    public void setClickY(Double clickY) {
        this.clickY = clickY;
    }

    public String submit() {
        if (x == null || y == null || r == null) {
            return null;
        }
        long start = System.nanoTime();
        boolean hit = areaCalculationService.isHit(x, y, r);
        long end = System.nanoTime();

        ResultDTO dto = new ResultDTO();
        dto.setX(x);
        dto.setY(y);
        dto.setR(r);
        dto.setHit(hit);
        dto.setExecutionTimeMs((end - start) / 1_000_000);

        resultService.save(dto);
        resultsBean.reload();

        return null;
    }

    public String submitFromClick() {
        if (clickX == null || clickY == null || r == null) {
            return null;
        }
        double boundedX = Math.max(-5.0, Math.min(3.0, clickX));
        double boundedY = Math.max(-3.0, Math.min(3.0, clickY));

        long start = System.nanoTime();
        boolean hit = areaCalculationService.isHit(boundedX, boundedY, r);
        long end = System.nanoTime();

        ResultDTO dto = new ResultDTO();
        dto.setX(boundedX);
        dto.setY(boundedY);
        dto.setR(r);
        dto.setHit(hit);
        dto.setExecutionTimeMs((end - start) / 1_000_000);

        resultService.save(dto);
        resultsBean.reload();

        return null;
    }

    public String goToStart() {
        return "start";
    }
}
