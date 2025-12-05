package hristo.bg.repository;

import hristo.bg.model.ResultEntity;

import javax.enterprise.context.ApplicationScoped;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.transaction.Transactional;
import java.util.List;

@ApplicationScoped
public class ResultRepository {

    @PersistenceContext(unitName = "web3PU")
    private EntityManager em;

    @Transactional
    public void save(ResultEntity entity) {
        em.persist(entity);
    }

    public List<ResultEntity> findAll() {
        return em.createQuery("SELECT r FROM ResultEntity r ORDER BY r.timestamp DESC", ResultEntity.class)
                .getResultList();
    }
}
