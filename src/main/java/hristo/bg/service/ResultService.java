package hristo.bg.service;

import hristo.bg.dto.ResultDTO;
import hristo.bg.mapping.ResultMapper;
import hristo.bg.model.ResultEntity;
import hristo.bg.repository.ResultRepository;

import javax.enterprise.context.ApplicationScoped;
import javax.inject.Inject;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@ApplicationScoped
public class ResultService {

    @Inject
    private ResultRepository repository;

    @Inject
    private ResultMapper mapper;

    public void save(ResultDTO dto) {
        if (dto.getTimestamp() == null) {
            dto.setTimestamp(LocalDateTime.now());
        }
        ResultEntity entity = mapper.toEntity(dto);
        repository.save(entity);
    }

    public List<ResultDTO> findAll() {
        return repository.findAll()
                .stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }
}
