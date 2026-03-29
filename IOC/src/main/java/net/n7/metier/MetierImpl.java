package net.n7.metier;

import net.n7.dao.IDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

@Component("MetierImpl")
public class MetierImpl implements IMetier {
    @Autowired
    @Qualifier("DaoImpl")
    private IDao  dao; // couplage faible

    public MetierImpl(IDao dao){
        this.dao = dao;
    }

    public MetierImpl(){
    }

    @Override
    public double calcul() {
        double t= dao.getData();
        return t * 180;
    }

    /*
    * Pour injecter  un objet de type IDao
    * */
    public void setDao(IDao dao) {
        this.dao = dao;
    }
}
