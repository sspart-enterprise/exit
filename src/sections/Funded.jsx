import FundedDetails from './FundedDetails';
import Notify from './Notify';
import { tradeOpen } from '../config';

// Plans, questions and the launch-list form: fetched right after the first screen, so it doesn't wait for them.
export default function Funded() {
  return <><FundedDetails />{!tradeOpen && <Notify />}</>;
}
