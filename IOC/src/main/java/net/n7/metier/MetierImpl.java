package net.n7.metier;

import net.n7.dao.IDao;

public class MetierImpl implements IMetier {
    private IDao  dao; // couplage faible

    public MetierImpl(IDao dao){
        this.dao = dao;
    }

    public MetierImpl(){
    }

    @java.lang.Override
    public double calcul() {
        double t= dao.getDat();
        return t * 180;
    }

    /*
    * Pour injecter  un objet de type IDao
    * */
    public void setDao(IDao dao) {
        this.dao = dao;
    }
}
