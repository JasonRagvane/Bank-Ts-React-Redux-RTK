import { useAppSelector } from "../app/hooks";

const Balance = () => {
  // const { balance } = useSyncExternalStore(store.subscribe, store.getState);
  const balance = useAppSelector((state) => state.balance);
  const quote = useAppSelector((state) => state.quote);

  return (
    <div className="text-center">
      <h1 className="font-bold text-8xl text-[gold]">Iron Bank of Braavos</h1>
      <h3 className="font-bold text-5xl text-[whitesmoke]">{quote}</h3>
      <h2 className="font-bold text-6xl text-[firebrick]">
        Balance: {balance}
      </h2>
    </div>
  );
};

export default Balance;
