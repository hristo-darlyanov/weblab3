package hristo.bg.mapping;

import hristo.bg.dto.ResultDTO;
import hristo.bg.model.ResultEntity;

import javax.enterprise.context.ApplicationScoped;

@ApplicationScoped
public class ResultMapper {

    public ResultEntity toEntity(ResultDTO dto) {
        ResultEntity entity = new ResultEntity();
        entity.setX(dto.getX());
        entity.setY(dto.getY());
        entity.setR(dto.getR());
        entity.setHit(dto.isHit());
        entity.setExecutionTimeMs(dto.getExecutionTimeMs());
        entity.setTimestamp(dto.getTimestamp());
        return entity;
    }

    public ResultDTO toDTO(ResultEntity entity) {
        ResultDTO dto = new ResultDTO();
        dto.setId(entity.getId());
        dto.setX(entity.getX());
        dto.setY(entity.getY());
        dto.setR(entity.getR());
        dto.setHit(entity.isHit());
        dto.setExecutionTimeMs(entity.getExecutionTimeMs());
        dto.setTimestamp(entity.getTimestamp());
        return dto;
    }
}
